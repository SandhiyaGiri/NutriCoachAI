'use client';

import type { FC } from 'react';
import { useState, useRef, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { answerGeneralQueryAction, textToSpeechAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, Loader2, MessageSquareQuote, User, Mic, Volume2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const formSchema = z.object({
  query: z.string().min(1, 'Please enter a question.'),
});
type FormData = z.infer<typeof formSchema>;

const GeneralQnaWidget: FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { user } = useAuth();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: '' },
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const onSubmit: SubmitHandler<FormData> = async data => {
    const userMessage: Message = { role: 'user', content: data.query };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    form.reset();

    const response = await answerGeneralQueryAction({
        query: data.query,
        name: user?.displayName || 'there',
    });

    if (response.success && response.data) {
      const assistantMessage: Message = {
        role: 'assistant',
        content: response.data.answer,
      };
      setMessages(prev => [...prev, assistantMessage]);
    } else {
      const errorMessage: Message = {
        role: 'assistant',
        content:
          response.error || 'Sorry, I encountered an error. Please try again.',
      };
      setMessages(prev => [...prev, errorMessage]);
    }
    setIsLoading(false);
  };
  
  const handleTextToSpeech = async (text: string) => {
    setIsPlaying(true);
    const response = await textToSpeechAction({ text });
    if (response.success && response.data) {
        const audio = new Audio(response.data.audio);
        audioRef.current = audio;
        audio.play();
        audio.onended = () => {
            setIsPlaying(false);
            audioRef.current = null;
        }
    } else {
        console.error("Failed to generate audio:", response.error);
        setIsPlaying(false);
    }
  };

  const handleSpeechToText = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
        setIsRecording(true);
    };

    recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
            .map(result => result[0])
            .map(result => result.transcript)
            .join('');
        form.setValue('query', transcript);
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
    };

    recognition.onend = () => {
        setIsRecording(false);
    };

    recognition.start();
  };


  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
          size="icon"
        >
          <MessageSquareQuote className="h-8 w-8" />
          <span className="sr-only">Ask a Question</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Ask a Question</SheetTitle>
          <SheetDescription>
            Have a general question? Ask our AI assistant anything.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="space-y-4 pr-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex items-start gap-3',
                    message.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  {message.role === 'assistant' && (
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                      <AvatarFallback>
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-[75%] rounded-lg p-3 text-sm group relative',
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    {message.content}
                     {message.role === 'assistant' && (
                      <Button
                        size="icon"
                        variant="ghost"
                        className="absolute -bottom-2 -right-2 h-6 w-6 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                        onClick={() => handleTextToSpeech(message.content)}
                        disabled={isPlaying}
                      >
                        <Volume2 className="h-4 w-4" />
                        <span className="sr-only">Read aloud</span>
                      </Button>
                    )}
                  </div>
                  {message.role === 'user' && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-3 justify-start">
                    <Avatar className="h-8 w-8 bg-primary text-primary-foreground">
                      <AvatarFallback>
                        <Bot className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                     <div className="bg-muted p-3 rounded-lg">
                        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                     </div>
                 </div>
              )}
            </div>
          </ScrollArea>
        </div>
        <SheetFooter>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-4 flex w-full gap-2"
            >
              <FormField
                control={form.control}
                name="query"
                render={({ field }) => (
                  <FormItem className="relative flex-1">
                    <FormControl>
                      <Input
                        placeholder="Type or say something..."
                        {...field}
                        autoComplete="off"
                        disabled={isLoading}
                        className="pr-10"
                      />
                    </FormControl>
                     <Button
                      size="icon"
                      variant="ghost"
                      className={cn(
                        "absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7",
                        isRecording && "text-destructive"
                      )}
                      onClick={handleSpeechToText}
                      disabled={isLoading}
                      type="button"
                    >
                      <Mic className="h-4 w-4" />
                      <span className="sr-only">Use microphone</span>
                    </Button>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                Send
              </Button>
            </form>
          </Form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default GeneralQnaWidget;

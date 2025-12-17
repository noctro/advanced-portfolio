
'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Check, Copy } from 'lucide-react';

interface CodePreviewProps {
    code: string;
}

export function CodePreview({ code }: CodePreviewProps) {
    const [hasCopied, setHasCopied] = useState(false);

    const onCopy = () => {
        navigator.clipboard.writeText(code);
        setHasCopied(true);
        setTimeout(() => {
            setHasCopied(false);
        }, 2000);
    };

    return (
        <div className="my-4 rounded-lg bg-secondary/30 dark:bg-black/20 border border-border relative group">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border text-xs text-muted-foreground">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="overflow-x-auto p-4 text-sm text-foreground/80">
                <code className="font-code">{code.trim()}</code>
            </pre>
            <Button
                onClick={onCopy}
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            >
                {hasCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                <span className="sr-only">Copy code</span>
            </Button>
        </div>
    );
}

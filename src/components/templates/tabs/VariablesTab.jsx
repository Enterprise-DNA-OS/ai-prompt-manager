import React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tag } from 'lucide-react';

export const VariablesTab = ({ variables }) => {
  if (variables.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[400px] text-center">
        <Tag className="h-12 w-12 text-muted-foreground/50 mb-4" />
        <p className="text-sm text-muted-foreground">
          No variables detected in this template
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Variables are defined using curly braces like {`{variable}`}
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-[400px]">
      <div className="space-y-3">
        {variables.map((variable, index) => (
          <Card key={index}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Badge variant="outline" className="font-mono">
                  {`{${variable}}`}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <label className="text-xs text-muted-foreground">
                  Example value:
                </label>
                <input
                  type="text"
                  placeholder={`Enter ${variable}...`}
                  className="w-full px-3 py-2 text-sm border rounded-md bg-background"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </ScrollArea>
  );
};

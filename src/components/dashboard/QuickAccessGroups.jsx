import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";

const QuickAccessGroup = ({ group }) => (
  <Link
    to={`/app/groups/${group.id}`}
    className="group"
  >
    <Card className="bg-gradient-to-r from-primary/10 to-primary/5 hover:from-primary/15 hover:to-primary/10 backdrop-blur-sm border-border shadow-lg hover:shadow-xl transition-all duration-300">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-1 text-card-foreground">{group.name}</h3>
        <p className="text-sm text-muted-foreground">{group.count} prompts</p>
      </CardContent>
    </Card>
  </Link>
);

const QuickAccessGroups = ({ groups }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {groups.map((group) => (
        <QuickAccessGroup key={group.id} group={group} />
      ))}
    </div>
  );
};

export { QuickAccessGroups };
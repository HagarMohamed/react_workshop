import { Card, CardBody, CardHeader, Skeleton } from "@heroui/react";

function PostSkeleton({ count = 3 }) {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} shadow="sm" className="w-full rounded-2xl p-2">  
          <CardHeader className="flex items-center gap-3">
            
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

           
            <div className="flex w-full flex-col gap-2">
              <Skeleton className="h-3 w-32 rounded-lg" />
              <Skeleton className="h-2.5 w-20 rounded-lg" />
            </div>
          </CardHeader>

          <CardBody className="gap-3 pt-1">
          
            <div className="space-y-2">
              <Skeleton className="h-3 w-4/5 rounded-lg" />
              <Skeleton className="h-3 w-3/5 rounded-lg" />
            </div>

            
            <Skeleton className="h-56 w-full rounded-xl" />

            
            <div className="flex gap-4 pt-1">
              <Skeleton className="h-4 w-12 rounded-lg" />
              <Skeleton className="h-4 w-12 rounded-lg" />
              <Skeleton className="h-4 w-8 rounded-lg" />
            </div>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}

export default PostSkeleton;

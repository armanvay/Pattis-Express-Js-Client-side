
import { Card, Button, CardHeader } from "@heroui/react";

const PostCard = ({ post }) => {
  return (
    <Card className="max-w-md  shadow-lg rounded-2xl hover:shadow-xl transition p-5 space-y-4">
      <CardHeader className="flex flex-col items-start gap-1 p-0">
        <h2 className="text-xl font-bold text-blue-600">{post.title}</h2>
        <p className="text-sm text-gray-500">{post.author}</p>
      </CardHeader>

      {/* Body */}
      <div>
        <p className="text-gray-700">{post.content}</p>
      </div>

      {/* Footer */}
      <div className="items-center pt-3">
        <Button size="sm" color="primary">
          Read More
        </Button>
      </div>
    </Card>
  );
};

export default PostCard;

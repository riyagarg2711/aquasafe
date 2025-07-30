import { CircleX, X } from "lucide-react";
type ErrorDisplayProps = {
  setError: React.Dispatch<React.SetStateAction<boolean>>;
};

const ErrorDisplay = ({ setError }: ErrorDisplayProps) => {
  return (
    <div className="bg-red-100 border-1 border-red-400 text-red-500 text-base p-1 mb-7 rounded-md flex justify-between max-w-md">
      <div className="flex gap-2 items-center">
        <div className="bg-red-400 p-1 rounded-md">
          <CircleX size={15} className="text-red-500 bg-white rounded-full" />
        </div>
        <p> Submission Failed. Please try again!</p>
      </div>
      <div>
        <X
          className="text-red-500 border-l-1 border-red-200 pl-1 cursor-pointer"
          onClick={() => setError(false)}
        />
      </div>
    </div>
  );
};

export default ErrorDisplay;

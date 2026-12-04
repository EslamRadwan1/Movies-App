type NoResultsProps = {
  message: string;
};

export default function NoResults({ message }: NoResultsProps) {
  return (
    <p className="px-6 py-16 text-center text-muted-foreground">{message}</p>
  );
}

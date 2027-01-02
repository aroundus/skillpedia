export const getErrorStatus = (error: unknown): number | undefined => {
  if (error instanceof Error && 'status' in error) {
    return (error as { status: number }).status;
  }

  return undefined;
};

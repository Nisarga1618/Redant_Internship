export const successResponse = (data: any) => {
  return {
    success: true,
    data,
  };
};

export const errorResponse = (error: string | object) => {
  return {
    success: false,
    error,
  };
};
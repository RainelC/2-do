import { Types } from 'mongoose';

export const ConvertStringToObjectId = (id: string) => {
  try {
    const _id: Types.ObjectId = new Types.ObjectId(id);
    return _id;
  } catch (error) {
    const err: any = new Error("Invalid Id");
    err.status = 400;
    throw err;
  }
};

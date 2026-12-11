import * as db from "../fake-db";

export const getUserByEmailIdAndPassword = async (
  uname: string,
  password: string
) => {
  let user = db.getUserByUsername(uname);

  if (user && user.password === password) {
    return user;
  }

  return null;
};

export const getUserById = async (id: number) => {
  let user = db.getUser(id);

  if (user) {
    return user;
  }
  
  return null;
};

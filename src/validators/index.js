import { body } from "express-validator";

const userRegisterValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is invalid"),
    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLowercase()
      .withMessage("Username must be lowercase")
      .isLength({ min: 3 })
      .withMessage("Username length must be 3-ch long"),
    body("password").trim().notEmpty().withMessage("Password is required"),
    body("fullName").trim().notEmpty(),
  ];
};

const userLoginValidator = () =>{
  return [
    body("email")
      .optional()
      .isEmail()
      .withMessage("Email is invalid"),
    body("password")
      .notEmpty()
      .withMessage("Password is required"),
  ]
}

const userChangeCurrentPasswordValidator = () =>{
  return[
    body("oldPassword").notEmpty().withMessage("Old password is required"),
    body("newPassword").notEmpty().withMessage("New password is required"),
  ];
};

const userForgotPasswordValidator = () =>{
  return[
    body("email")
      .isEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Email is required")
  ];
};

const userResetForgotPasswordValidator = () =>{
  return[
    body("newPassword")
      .isEmpty()
      .withMessage("Password is required")
  ];
};

export { userRegisterValidator, userLoginValidator, userChangeCurrentPasswordValidator, userForgotPasswordValidator, userResetForgotPasswordValidator  };

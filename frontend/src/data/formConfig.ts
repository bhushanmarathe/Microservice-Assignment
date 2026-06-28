export const formConfig = {
  data: [
    {
      id: 1,
      name: "Full Name",
      fieldType: "TEXT",
      minLength: 1,
      maxLength: 100,
      defaultValue: "John Doe",
      required: true,
    },
    {
      id: 2,
      name: "Email",
      fieldType: "TEXT",
      minLength: 1,
      maxLength: 50,
      defaultValue: "hello@mail.com",
      required: true,
    },
    {
      id: 3,
      name: "Gender",
      fieldType: "LIST",
      defaultValue: "Male",
      required: true,
      options: ["Male", "Female", "Others"],
    },
    {
      id: 4,
      name: "Love React?",
      fieldType: "RADIO",
      defaultValue: "Yes",
      required: true,
      options: ["Yes", "No"],
    },
  ],
};

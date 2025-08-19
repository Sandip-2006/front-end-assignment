import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  args: {
    label: "Name",
    placeholder: "Enter text",
  },
};
export default meta;

type Story = StoryObj<typeof InputField>;

export const Default: Story = {};

export const WithHelper: Story = {
  args: {
    helperText: "This is required",
  },
};

export const Error: Story = {
  args: {
    invalid: true,
    errorMessage: "Field required",
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    type: "password",
    passwordToggle: true,
    clearButton: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: "Can't type",
  },
};

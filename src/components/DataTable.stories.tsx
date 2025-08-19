import type { Meta, StoryObj } from "@storybook/react";
import DataTable from "./DataTable";

type User = { id: number; name: string; email: string; age: number };

const columns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email" },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
] as const;

const data: User[] = [
  { id: 1, name: "Aman", email: "aman@test.com", age: 22 },
  { id: 2, name: "Bhavna", email: "bhavna@test.com", age: 25 },
  { id: 3, name: "Chirag", email: "chirag@test.com", age: 20 },
];

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable<User>,
};
export default meta;

type Story = StoryObj<typeof DataTable<User>>;

export const Default: Story = {
  args: {
    data,
    columns,
    rowKey: "id",
  },
};

export const Selectable: Story = {
  args: {
    data,
    columns,
    selectable: true,
    rowKey: "id",
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
  },
};

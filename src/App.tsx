
import InputField from './components/InputField'
import DataTable from './components/DataTable'
import { useState } from 'react'

type User = { id: number; name: string; email: string; age: number }

export default function App() {
  const [name, setName] = useState('')

  const data: User[] = [
    { id: 1, name: 'Aman', email: 'aman@test.com', age: 22 },
    { id: 2, name: 'Bhavna', email: 'bhavna@test.com', age: 25 },
    { id: 3, name: 'Chirag', email: 'chirag@test.com', age: 20 },
  ]

  const columns = [
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email' },
    { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
  ] as const

  return (
    <div className="p-6 space-y-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold">InputField Demo</h1>
      <InputField
        label="Name"
        placeholder="Enter your name"
        helperText="This is required"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <InputField label="Password" type="password" passwordToggle clearButton />
      <InputField label="Disabled" disabled placeholder="Can't type" />
      <InputField label="Error" invalid errorMessage="Field required" />

      <h1 className="text-xl font-bold mt-6">DataTable Demo</h1>
      <DataTable<User>
        data={data}
        columns={columns}
        selectable
        rowKey="id"
      />
    </div>
  )
}

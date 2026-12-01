"use client"
import PeopleTable from "../Table";

export default async function PeopleTablePage() {
  return <PeopleTable users={[]} fetchUsers={() => {}} />;
}
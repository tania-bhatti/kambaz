import Link from "next/link";
import { FaFileAlt } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { useAssignmentsStore } from "@/app/(kambaz)/store/assignmentsStore";
import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";

export default function AssignmentItem({
  cid, aid, title, details, onDeleteAssignment, onUpdateAssignment
}: {
  cid: string;
  aid: string;
  title: string;
  details: string;
  onDeleteAssignment: () => void;
  onUpdateAssignment: () => void;
}) {
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY" || currentUser?.role === "ADMINISTRATOR";
  return (
    <li className="wd-assignment-list-item mb-3 flex gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <FaFileAlt className="mt-1 shrink-0 text-xl text-green-700" />
      <div className="flex-1">
        <Link
          href={`/courses/${cid}/assignments/${aid}`}
          className="wd-assignment-link font-semibold text-neutral-900 no-underline"
        >
          {title}
        </Link>
        <div className="mt-1 text-sm text-neutral-600">{details}</div>
      </div>
      {isFaculty && (
      <FaTrash className="mt-1 shrink-0 text-xl text-red-700 cursor-pointer" 
        onClick={onDeleteAssignment}
        title="Delete assignment"
      />
      )}
    </li>
  );
}
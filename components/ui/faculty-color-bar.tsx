import { facultyList } from "@/lib/faculty-config";

export function FacultyColorBar() {
  return (
    <div className="flex h-2 w-full">
      {facultyList.map((faculty) => (
        <div
          key={faculty.id}
          className="flex-1"
          style={{ backgroundColor: faculty.color }}
          title={faculty.abbr}
        />
      ))}
    </div>
  );
}

import { projects } from "@/content/projects";

/** Disappears by itself once every entry in the portfolio is a real project. */
export function SampleNotice() {
  if (!projects.some(({ isSample }) => isSample)) return null;
  return (
    <p className="max-w-[62ch] text-lead text-slate">
      Images marked as samples illustrate the type of work. They are not projects we have completed. Verified
      project photographs will replace them.
    </p>
  );
}

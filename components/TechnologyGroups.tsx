import type { SkillGroup } from "@/types/portfolio";

interface TechnologyGroupsProps {
  groups: SkillGroup[];
}

export function TechnologyGroups({ groups }: TechnologyGroupsProps) {
  return (
    <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group) => (
        <div key={group.id} className="border-t border-foreground/20 pt-5">
          <h3 className="text-base font-medium tracking-[-0.015em] text-foreground">
            {group.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {group.description}
          </p>
          <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm text-foreground/90">
            {group.skills.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-2.5 leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 shrink-0 rounded-full bg-accent/70"
                />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

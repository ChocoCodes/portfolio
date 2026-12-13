import { TechStack } from "@/utils/types";

export const StackTile = ({ icon: Icon, name }: TechStack) => (
    <div className="inline-flex items-center gap-2 font-sora text-sm text-default">
        <Icon className="size-8 shrink-0 md:size-10" aria-hidden="true" />
        <span>{name}</span>
    </div>
);
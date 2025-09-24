import type { ChatTypeType } from "@/types/ui/chattype";
import type { OBSSuperchatChatKey } from "@/types/ui/obs-overlay-setting";
import type { presetUserVariantsValueType } from "@/types/data/obs-overlay";
import type { OBSOverlayChatKeyPropsType } from "@/types/store/obs-overlay";
import type { JSX } from "react";

export type ChatTypeStrategyType = Record<
  OBSOverlayChatKeyPropsType | 'Donate', 
  ((props: ChatTypeType) => JSX.Element) | null
>

export type VerifiedIconStrategyType = Record<
  presetUserVariantsValueType, 
  (({ srcAvatar }: {  srcAvatar: string }) => JSX.Element) | null
>

export type ModeratorIconStrategyType = Record<
  presetUserVariantsValueType, 
  (({ srcAvatar }: {  srcAvatar: string }) => JSX.Element) | null
>

export type MemberIconStrategyType = Record<
  presetUserVariantsValueType, 
  (({ srcAvatar, srcTypeMember }: { srcAvatar: string, srcTypeMember?: string }) => JSX.Element) | null
>

export type SuperchatIconStrategyType = Record<
  Exclude<OBSSuperchatChatKey, 'Normal'>,
  MemberIconStrategyType | ModeratorIconStrategyType | VerifiedIconStrategyType
>
import type { ChatTypeStrategyType, MemberIconStrategyType, ModeratorIconStrategyType, SuperchatIconStrategyType, VerifiedIconStrategyType } from "@/types";
import { MemberChat, ModeratorChat, NormalChat, SuperchatChat, VerifiedChat } from "@/components/presenters/ui-chattype";
import { DefaultAvatarVertifed } from "@/components/presenters/ui-chattype/AvatarVertifed";
import { DefaultAvatarModerator } from "@/components/presenters/ui-chattype/AvatarModerator";
import { DefaultAvatarMember } from "@/components/presenters/ui-chattype/AvatarMember";
import DonateType from "@/components/presenters/ui-donatetype";

export const ChatTypeStrategy: ChatTypeStrategyType = {
  "Moderator": ModeratorChat,
  "Normal": NormalChat,
  "Superchat": SuperchatChat,
  "Member": MemberChat,
  "Verified": VerifiedChat,
  "Donate": DonateType
}

export const VerifiedIconStrategy: VerifiedIconStrategyType = {
  default: ({ srcAvatar }) => DefaultAvatarVertifed({ srcAvatar }),
  "Mori Seikai": ({ srcAvatar }) => DefaultAvatarVertifed({ srcAvatar }),
  "Siini": ({ srcAvatar }) => DefaultAvatarVertifed({ srcAvatar }),
  "Empty": ({ srcAvatar }) => DefaultAvatarVertifed({ srcAvatar }),
}

export const ModeratorIconStrategy: ModeratorIconStrategyType = {
  default: ({ srcAvatar }) => DefaultAvatarModerator({ srcAvatar }),
  "Mori Seikai": ({ srcAvatar }) => DefaultAvatarModerator({ srcAvatar }),
  "Siini": ({ srcAvatar }) => DefaultAvatarModerator({ srcAvatar }),
  "Empty": ({ srcAvatar }) => DefaultAvatarModerator({ srcAvatar }),  
}

export const MemberIconStrategy: MemberIconStrategyType = {
  default: ({ srcAvatar, srcTypeMember }) => DefaultAvatarMember({ srcAvatar, srcTypeMember }),
  "Mori Seikai": ({ srcAvatar, srcTypeMember }) => DefaultAvatarMember({ srcAvatar, srcTypeMember }),
  "Siini": ({ srcAvatar, srcTypeMember }) => DefaultAvatarMember({ srcAvatar, srcTypeMember }),
  "Empty": ({ srcAvatar, srcTypeMember }) => DefaultAvatarMember({ srcAvatar, srcTypeMember }),
}

export const SuperchatIconStrategy: SuperchatIconStrategyType = {
  Member: MemberIconStrategy,
  Moderator: ModeratorIconStrategy,
  Verified: VerifiedIconStrategy
}
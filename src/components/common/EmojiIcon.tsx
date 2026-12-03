interface EmojiIconProps {
  emoji: string;
  className?: string;
}

export default function EmojiIcon({ emoji, className = "" }: EmojiIconProps) {
  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 items-center justify-center leading-none ${className}`}>
      {emoji}
    </span>
  );
}

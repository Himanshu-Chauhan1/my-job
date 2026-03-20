import { initials } from '../../utils/formatUtils';

interface Props { name: string; size?: 'sm' | 'md' | 'lg'; }

const SIZES = { sm: 'w-8 h-8 text-xs', md: 'w-11 h-11 text-sm', lg: 'w-14 h-14 text-base' };

export function ProfileAvatar({ name, size = 'md' }: Props) {
  return (
    <div className={`${SIZES[size]} rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold shrink-0 select-none`}>
      {initials(name)}
    </div>
  );
}

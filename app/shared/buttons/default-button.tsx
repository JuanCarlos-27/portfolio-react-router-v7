import { Link } from 'react-router';

interface Props {
  type: 'primary' | 'secondary' | 'inline';
  redirectTo: string;
  children: React.ReactNode;
  openInNewTab?: boolean;
}

export function Button({ type, redirectTo, children, openInNewTab }: Props) {
  const getButtonClasses = () => {
    if (type === 'primary') {
      return 'bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition';
    }
    return 'border border-blue-500 text-blue-400 px-6 py-2 rounded hover:bg-blue-600 hover:text-white transition';
  };

  if (type === 'inline') {
    const className = 'flex items-center gap-2 text-blue-400 hover:underline text-sm ';
    const content = children;

    return openInNewTab ? (
      <a href={redirectTo} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    ) : (
      <Link to={redirectTo} className={className}>
        {content}
      </Link>
    );
  }

  const className = getButtonClasses();

  return openInNewTab ? (
    <a href={redirectTo} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link to={redirectTo} className={className}>
      {children}
    </Link>
  );
}

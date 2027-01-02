import { useEffect, useRef, useState } from 'react';

type AuthVariant = 'login' | 'register';

const titles: Record<AuthVariant, { id: string; text: string }> = {
  login: { id: 'login-title', text: 'Log in' },
  register: { id: 'register-title', text: 'Register' },
};

const deleteDelay = 55;
const typeDelay = 75;
const typeStartDelay = 90;

type AuthHeadingProps = {
  variant: AuthVariant;
};

export function AuthHeading({ variant }: AuthHeadingProps) {
  const target = titles[variant];
  const [displayedTitle, setDisplayedTitle] = useState(target.text);
  const displayedTitleRef = useRef(target.text);

  useEffect(() => {
    if (displayedTitleRef.current === target.text) {
      return;
    }

    let timeout: ReturnType<typeof setTimeout>;
    const currentTitle = displayedTitleRef.current;
    let currentLength = currentTitle.length;

    const updateTitle = (nextTitle: string) => {
      displayedTitleRef.current = nextTitle;
      setDisplayedTitle(nextTitle);
    };

    const typeTitle = (typedLength: number) => {
      const nextLength = typedLength + 1;

      updateTitle(target.text.slice(0, nextLength));

      if (nextLength < target.text.length) {
        timeout = setTimeout(() => typeTitle(nextLength), typeDelay);
      }
    };

    const eraseTitle = () => {
      currentLength -= 1;
      updateTitle(currentTitle.slice(0, currentLength));

      if (currentLength > 0) {
        timeout = setTimeout(eraseTitle, deleteDelay);
      } else {
        timeout = setTimeout(() => typeTitle(0), typeStartDelay);
      }
    };

    timeout = setTimeout(eraseTitle, deleteDelay);

    return () => clearTimeout(timeout);
  }, [target.text]);

  return (
    <div className="auth-heading">
      <p className="auth-brand">Connexio.</p>
      <h1 id={target.id}>{displayedTitle}</h1>
    </div>
  );
}

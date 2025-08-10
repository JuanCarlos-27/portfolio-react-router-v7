import { Button } from './buttons/default-button';

interface Props {
  name: string;
  text: string;
}

export default function Hero({ name, text }: Props) {
  return (
    <header className="text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-300">
      <h2 className="text-4xl font-bold mb-4">Hey, I&apos;m {name} 👋</h2>
      <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-6">{text}</p>
      <div className="flex justify-center gap-4">
        <Button type="primary" redirectTo="/projects">
          View Projects
        </Button>
        <Button type="secondary" redirectTo="/contact">
          Contact Me
        </Button>
      </div>
    </header>
  );
}

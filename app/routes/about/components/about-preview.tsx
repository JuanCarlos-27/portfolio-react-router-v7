import { Button } from '~/shared/buttons/default-button';

export default function AboutPreview() {
  return (
    <section className="mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-gray-900">
      <img
        src="/images/profile.jpg"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
      />
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">👋 About Me</h2>
        <p className="text-gray-200 mb-4 max-w 4xl">
          I’m Brad — a self-taught developer and educator passionate about building friendly digital
          experiences and helping others grow into confident modern devs.
        </p>
        <Button redirectTo="/about" type="inline">
          Learn More About Me
        </Button>
      </div>
    </section>
  );
}

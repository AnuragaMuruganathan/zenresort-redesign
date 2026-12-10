import { Btn, Rings } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="frame frame--last bg-cream" aria-label="Page not found">
      <div className="panel relative h-full items-start">
        <Rings className="right-[-80px] top-[-80px] h-[320px] w-[320px]" />
        <h1 className="display">This path leads nowhere</h1>
        <p className="lead">The page you are looking for has moved or no longer exists.</p>
        <Btn href="/">Back to home</Btn>
      </div>
    </section>
  );
}

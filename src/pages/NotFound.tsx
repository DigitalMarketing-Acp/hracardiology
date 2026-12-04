import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap py-10 text-center sm:py-20">
      <p className="eyebrow mb-3">Error 404</p>
      <h1 className="text-2xl sm:text-4xl">We couldn't find that page</h1>
      <p className="lead mx-auto mt-3 text-base sm:mt-4 sm:text-[1.2rem] max-w-lg">The page may have moved. You can head back home or browse our services.</p>
      <div className="mt-5 grid grid-cols-2 justify-center gap-2 sm:mt-8 sm:flex sm:gap-3">
        <Btn to="/">Back to Home</Btn>
        <Btn to="/services" variant="secondary">Our Services</Btn>
      </div>
    </section>
  );
}

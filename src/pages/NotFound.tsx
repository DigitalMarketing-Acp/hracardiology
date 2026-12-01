import { Btn } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap py-20 text-center">
      <p className="eyebrow mb-3">Error 404</p>
      <h1 className="text-4xl">We couldn't find that page</h1>
      <p className="lead mx-auto mt-4 max-w-lg">The page may have moved. You can head back home or browse our services.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Btn to="/">Back to Home</Btn>
        <Btn to="/services" variant="secondary">Our Services</Btn>
      </div>
    </section>
  );
}

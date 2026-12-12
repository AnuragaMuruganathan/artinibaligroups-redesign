import Words from "@/components/fx/Words";
import ScrollFx from "@/components/ScrollFx";
import Link from "next/link";
import Pic from "@/components/Pic";

export default function NotFound() {
  return (
    <>
    <section className="frame nf" aria-labelledby="nf-title">
      <div className="tile nf-img">
        <Pic k="a2-g9" alt="" w={60} h={0.76} />
      </div>
      <div className="copy">
        <Words as="h1" id="nf-title" className="script h1" text={"This path is not|on our map"} />
        <p className="lead">The page you are looking for has moved. Let us take you back to Ubud.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-gold">Back to home</Link>
        </div>
      </div>
    </section>
    <ScrollFx />
    </>
  );
}

import { BlogPosts } from "app/components/posts";

export default function Page() {
  return (
    <section>
      <hgroup className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          MgA. Vojtěch Janošík
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Design Engineer
        </p>
      </hgroup>
      <p className="mb-4">
        {`Jsem digitální designér a vývojář. Specializuji se na design engineering – disciplínu, která překonává propast mezi statickým vizuálem a technickou implementací. Baví mě tvořit interaktivní weby, které uživatelům dávají svobodu objevovat komplexní témata vlastním tempem. Pracuji s ekosystémem React, Next.js a Tailwind CSS.`}
      </p>
      <p className="mb-4">
        Detailní portfolio právě připravuji. Do té doby si můžete prohlédnout
        výběr mých školních projektů na Showcase, nebo mě pro rovnou kontaktovat
        přes e-mail či Instagram.
      </p>
      {/*<div className="my-8">
        <BlogPosts />
      </div>*/}
    </section>
  );
}

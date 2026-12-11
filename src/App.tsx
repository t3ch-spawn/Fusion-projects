import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { projects } from "./projects";
import type { Project, ProjectImage } from "./projects";

gsap.registerPlugin(SplitText);

function reverseAndClose(
  animation: gsap.core.Timeline | null,
  onClose: () => void,
  reverseSpeed = 1.4,
) {
  if (!animation || animation.progress() === 0) {
    onClose();
    return;
  }

  if (!animation.reversed()) {
    animation
      .eventCallback("onReverseComplete", onClose)
      .timeScale(reverseSpeed)
      .reverse();
  }
}

function ImageFrame({
  image,
  fit = image.fit ?? "cover",
}: {
  image: ProjectImage;
  fit?: "cover" | "contain";
}) {
  return (
    <span className="image-frame relative grid w-full place-items-center overflow-hidden rounded-[inherit] border border-stone-300 bg-stone-100">
      {image.src ? (
        <img
          src={image.src}
          alt={image.label}
          className={`absolute inset-0 size-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
        />
      ) : (
        <span
          aria-hidden="true"
          className="placeholder-icon relative block size-8 rounded-md border border-current text-stone-400"
        />
      )}
    </span>
  );
}

function ProjectDetails({
  project,
  onClose,
  onEnlarge,
}: {
  project: Project;
  onClose: () => void;
  onEnlarge: (image: ProjectImage) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const description = useRef<HTMLParagraphElement>(null);
  const transition = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    modal.showModal();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => modal.close();
    }

    const motion = gsap.context(() => {
      const descriptionStart = 0.09;
      const animation = gsap
        .timeline({ defaults: { duration: 0.4, ease: "power2.inOut" } })
        .fromTo(modal, { "--overlay-reveal": 0 }, { "--overlay-reveal": 1 }, 0)
        .from(content.current, { opacity: 0, y: 10 }, 0)
        .from(
          modal.querySelectorAll("[data-gallery-item]"),
          {
            opacity: 0,
            x: 24,
            stagger: 0.08,
            ease: "power2.out",
            immediateRender: true,
          },
          descriptionStart + 0.24,
        );
      transition.current = animation;

      const split = SplitText.create(description.current!, {
        type: "lines",
        autoSplit: true,
        onSplit: ({ lines }) => {
          const reveal = gsap.from(lines, {
            opacity: 0,
            y: 18,
            stagger: 0.048,
            duration: 0.4,
            ease: "power2.out",
            immediateRender: true,
          });
          animation.add(reveal, descriptionStart);
          return reveal;
        },
      });

      return () => split.revert();
    });

    return () => {
      motion.revert();
      transition.current = null;
      modal.close();
    };
  }, []);

  function closeDetails() {
    reverseAndClose(transition.current, onClose, 1.6);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      className="project-details fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-x-hidden overflow-y-auto overscroll-contain bg-transparent text-white"
      onCancel={(event) => {
        event.preventDefault();
        closeDetails();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDetails();
      }}
    >
      <div
        ref={content}
        className="pointer-events-none mx-auto max-w-[90rem] px-6 pt-6 pb-16 sm:px-10 sm:pt-10 lg:px-12"
      >
        <button
          type="button"
          autoFocus
          className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-black/40 px-4 text-sm font-semibold transition-colors hover:border-[#ff864b] hover:text-[#ff864b]"
          onClick={closeDetails}
        >
          <span aria-hidden="true" className="mb-[3px]">←</span> Back to projects
        </button>

        <div className="mt-8 grid items-start gap-8 sm:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div className="pointer-events-auto max-w-2xl border-t-2 border-[#ff864b] pt-5">
            <h2
              id="project-title"
              className="text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl"
            >
              {project.title}
            </h2>
            <p
              ref={description}
              className="mt-6 text-base/7 text-stone-100 sm:text-lg/8"
            >
              {project.description}
            </p>
          </div>

          <div className="project-gallery">
            <p
              id="project-gallery-hint"
              className="mb-4 text-center text-lg font-medium text-stone-200 sm:text-xl"
            >
              Click an image to enlarge it.
            </p>
            <ul
              aria-label="Project images"
              aria-describedby="project-gallery-hint"
              className="flex flex-wrap"
            >
              {project.gallery.map((image) => (
                <li key={image.label} data-gallery-item>
                  <button
                    type="button"
                    className="gallery-button pointer-events-auto block w-full cursor-zoom-in rounded-lg"
                    aria-label={`Enlarge ${image.label}`}
                    onClick={() => {
                      if (!transition.current?.reversed()) onEnlarge(image);
                    }}
                  >
                    <ImageFrame image={image} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Lightbox({
  image,
  onClose,
}: {
  image: ProjectImage;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const figure = useRef<HTMLElement>(null);
  const transition = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    modal.showModal();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => modal.close();
    }

    const motion = gsap.context(() => {
      transition.current = gsap
        .timeline({ defaults: { duration: 0.35, ease: "power2.out" } })
        .fromTo(modal, { "--overlay-reveal": 0 }, { "--overlay-reveal": 1 }, 0)
        .from(figure.current, { opacity: 0, scale: 0.73 }, 0);
    });

    return () => {
      motion.revert();
      transition.current = null;
      modal.close();
    };
  }, []);

  function closeImage() {
    reverseAndClose(transition.current, onClose);
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="image-caption"
      className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-auto overscroll-contain bg-transparent text-white open:grid open:place-items-center"
      onCancel={(event) => {
        event.preventDefault();
        closeImage();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeImage();
      }}
    >
      <button
        type="button"
        autoFocus
        aria-label="Close enlarged image"
        className="absolute top-4 right-4 z-10 flex justify-center items-center size-11  rounded-full border border-white/40 bg-stone-950/80 text-2xl leading-none transition-colors hover:bg-fusion sm:top-6 sm:right-6"
        onClick={closeImage}
      >
        <span aria-hidden="true" className="leading-[90%] mb-1">
          ×
        </span>
      </button>
      <figure
        ref={figure}
        className="lightbox-figure pointer-events-none py-14"
      >
        <div className="pointer-events-auto rounded-xl">
          <ImageFrame image={image} fit="contain" />
        </div>
        <figcaption
          id="image-caption"
          className="pointer-events-auto mt-3 text-center text-sm font-medium"
        >
          {image.label}
        </figcaption>
      </figure>
    </dialog>
  );
}

function App() {
  const [project, setProject] = useState<Project | null>(null);
  const [image, setImage] = useState<ProjectImage | null>(null);

  return (
    <>
      <header className="border-t-4 border-fusion bg-stone-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16 lg:py-20">
          <h1 className="max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            My <span className="text-[#ff864b]">Fusion 360</span> Projects
          </h1>
          <p className="mt-5 max-w-xl text-base/7 text-stone-300 sm:text-lg/8">
            I’m Boluwatife Olusanya, and I designed the projects featured below
            in Autodesk Fusion 360.
            Screenshots from the Fusion workspace show how the designs came
            together, and photos of 3D-printed parts show how some turned out.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-8 pb-16 sm:px-10 sm:pt-12">
        <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((item) => (
            <li key={item.id} className="w-full max-w-[440px]">
              <article>
                <button
                  type="button"
                  className="card-image group relative block w-full rounded-xl"
                  aria-label={`View project: ${item.title}`}
                  aria-haspopup="dialog"
                  onClick={() => setProject(item)}
                >
                  <ImageFrame image={item.cover} />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-stone-300 bg-white text-lg text-stone-950 transition-colors group-hover:border-fusion group-hover:bg-fusion group-hover:text-white"
                  >
                    ↗
                  </span>
                </button>
                <h2 className="mt-4 text-xl font-bold tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm/6 text-stone-600">{item.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      </main>

      <footer className="border-t border-stone-200 px-6 py-6 text-center text-sm text-stone-700">
        <p>
          Projects designed by{" "}
          <a
            target="_blank"
            href="https://t3chspawn.vercel.app/"
            className="font-semibold text-fusion underline underline-offset-4"
          >
            Olusanya Boluwatife
          </a>
        </p>
      </footer>

      {project && (
        <ProjectDetails
          project={project}
          onClose={() => setProject(null)}
          onEnlarge={setImage}
        />
      )}
      {image && <Lightbox image={image} onClose={() => setImage(null)} />}
    </>
  );
}

export default App;

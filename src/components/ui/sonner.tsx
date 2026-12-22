import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast:
            "bg-carbon-950 text-paper-50 border border-graphite-700 font-sans text-sm",
          description: "text-stone-300",
          actionButton: "bg-brand-500 text-carbon-950 font-semibold",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };

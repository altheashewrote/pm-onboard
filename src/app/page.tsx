import InventoryList from "../components/InventoryList";
import ItemForm from "../components/ItemForm";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black">
      <div className="w-full max-w-6xl pt-16 px-16 items-center mb-9">
        <h1 className="font-bold tracking-tight text-2xl text-left mb-4">
          OPEN PROJECT INVENTORY
        </h1>
        <p className="text-light tracking-tight text-lg text-left text-neutral-400 mb-4">a place for PMs to keep track of what they're building with.</p>
        <a className="underline text-light tracking-tight text-lg hover:text-neutral-500 text-center text-neutral-700 mb-4" href="https://openprojectberkeley.com">visit the OP website!</a>
      </div>
      
      <main className="flex w-full max-w-6xl flex-row items-start justify-between gap-8 px-16 pb-16">
        <div className="flex-1">
          <InventoryList/>
        </div>
        <div className="w-96">
          <ItemForm/>
        </div>
      </main>
    </div>
  );
}
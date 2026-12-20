import SettingNav from "./SettingNav";


const SettingsLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col lg:h-[calc(100dvh-10rem)]">
      <div className="mb-4 shrink-0 ">
        <h1 className="text-xl font-medium sm:text-2xl">Settings</h1>
        <p className="text-sm text-muted-foreground sm:text-base">Manage Account Here.</p>
      </div>

      <div className="grid min-h-0 flex-1 gap-4  sm:gap-6 lg:grid-cols-[15rem_1fr] lg:grid-rows-[minmax(0,1fr)] lg:gap-8 2xl:grid-cols-[17rem_1fr]">
        <aside className="lg:min-h-0 lg:overflow-y-auto scroll-thin">
          <SettingNav />
        </aside>

        <div className="scroll-thin min-h-0 min-w-0 p-3 bg-[#E9E9EB]/30 rounded-2xl  lg:overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
export default SettingsLayout

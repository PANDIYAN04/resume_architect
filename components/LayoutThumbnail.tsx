
import React from 'react';

interface LayoutThumbnailProps {
  type: string;
  active: boolean;
  color: string;
}

const LayoutThumbnail: React.FC<LayoutThumbnailProps> = ({ type, active, color }) => {
  const renderLayoutPreview = () => {
    switch (type) {
      case 'sidebar':
        return (
          <div className="flex h-full w-full bg-white overflow-hidden border border-slate-200">
            <div className="w-[30%] h-full bg-slate-100 p-1 flex flex-col gap-1">
              <div className="w-3 h-3 rounded-full bg-slate-300 mx-auto mt-1" />
              <div className="h-0.5 w-[80%] bg-slate-300 mx-auto" />
              <div className="h-0.5 w-[60%] bg-slate-300 mx-auto" />
              <div className="mt-2 h-1 w-[80%] bg-slate-200 mx-auto" />
              <div className="h-0.5 w-[70%] bg-slate-200 mx-auto" />
              <div className="h-0.5 w-[75%] bg-slate-200 mx-auto" />
            </div>
            <div className="flex-1 p-2 flex flex-col gap-1.5">
              <div className="h-1.5 w-[60%]" style={{ backgroundColor: color }} />
              <div className="h-0.5 w-[40%] bg-slate-300" />
              <div className="mt-1 h-1 w-[30%] bg-slate-400" />
              <div className="h-0.5 w-full bg-slate-100" />
              <div className="h-0.5 w-full bg-slate-100" />
              <div className="h-0.5 w-[80%] bg-slate-100" />
            </div>
          </div>
        );
      case 'executive':
        return (
          <div className="flex flex-col h-full w-full bg-white overflow-hidden border border-slate-200">
            <div className="h-1 w-full" style={{ backgroundColor: color }} />
            <div className="p-2 flex justify-between items-start">
              <div className="flex flex-col gap-1">
                <div className="h-2 w-16 bg-slate-800" />
                <div className="h-1 w-10 bg-slate-400" />
              </div>
              <div className="flex flex-col gap-0.5 items-end">
                <div className="h-0.5 w-6 bg-slate-300" />
                <div className="h-0.5 w-8 bg-slate-300" />
              </div>
            </div>
            <div className="px-2 grid grid-cols-3 gap-2 flex-1">
              <div className="col-span-2 flex flex-col gap-1.5 pt-1">
                <div className="h-0.5 w-full bg-slate-200" />
                <div className="h-1 w-12 bg-slate-400 mt-1" />
                <div className="h-0.5 w-full bg-slate-100" />
                <div className="h-0.5 w-full bg-slate-100" />
              </div>
              <div className="col-span-1 flex flex-col gap-1 pt-1 border-l border-slate-50 pl-1">
                <div className="h-1 w-full bg-slate-200" />
                <div className="h-0.5 w-full bg-slate-100" />
                <div className="h-0.5 w-full bg-slate-100" />
              </div>
            </div>
          </div>
        );
      case 'classic':
        return (
          <div className="flex flex-col h-full w-full bg-white overflow-hidden border border-slate-200">
            <div className="p-2 text-center flex flex-col items-center gap-1 border-b border-slate-100">
              <div className="h-2 w-20 bg-slate-900" />
              <div className="h-1 w-12 bg-slate-400" />
              <div className="flex gap-1">
                <div className="h-0.5 w-4 bg-slate-200" />
                <div className="h-0.5 w-4 bg-slate-200" />
              </div>
            </div>
            <div className="p-2 flex flex-col gap-2">
              <div className="h-1 w-10 bg-slate-300" />
              <div className="h-0.5 w-full bg-slate-100" />
              <div className="h-0.5 w-full bg-slate-100" />
              <div className="mt-1 h-1 w-10 bg-slate-300" />
              <div className="h-0.5 w-full bg-slate-100" />
            </div>
          </div>
        );
      case 'minimalist':
        return (
          <div className="flex flex-col h-full w-full bg-white overflow-hidden border border-slate-200">
            <div className="p-4 flex flex-col gap-2">
              <div className="h-2 w-16 bg-slate-900" />
              <div className="h-1 w-24 bg-slate-200" />
              <div className="mt-4 h-0.5 w-8 bg-slate-400" />
              <div className="h-0.5 w-full bg-slate-100" />
              <div className="h-0.5 w-full bg-slate-100" />
              <div className="mt-2 h-0.5 w-8 bg-slate-400" />
              <div className="h-0.5 w-full bg-slate-100" />
            </div>
          </div>
        );
      case 'academic':
        return (
          <div className="flex flex-col h-full w-full bg-white overflow-hidden border border-slate-200">
            <div className="p-2 text-center border-b border-slate-900 mx-2 mt-2">
              <div className="h-2 w-24 bg-slate-900 mx-auto" />
            </div>
            <div className="p-2 space-y-2">
              <div className="border-t border-slate-900 pt-1">
                <div className="h-1 w-12 bg-slate-800" />
                <div className="h-0.5 w-full bg-slate-100 mt-1" />
                <div className="h-0.5 w-[90%] bg-slate-100 mt-0.5" />
              </div>
              <div className="border-t border-slate-900 pt-1">
                <div className="h-1 w-12 bg-slate-800" />
                <div className="h-0.5 w-full bg-slate-100 mt-1" />
                <div className="h-0.5 w-[90%] bg-slate-100 mt-0.5" />
              </div>
            </div>
          </div>
        );
      case 'modern':
      default:
        return (
          <div className="flex flex-col h-full w-full bg-white overflow-hidden border border-slate-200">
            <div className="p-2 border-b border-slate-100 flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-slate-100" />
              <div className="flex-1 flex flex-col gap-0.5">
                <div className="h-1.5 w-[60%] bg-slate-800" />
                <div className="h-1 w-[30%]" style={{ backgroundColor: color }} />
              </div>
            </div>
            <div className="p-2 grid grid-cols-3 gap-2">
              <div className="col-span-2 flex flex-col gap-1">
                <div className="h-1 w-8 bg-slate-300" />
                <div className="h-0.5 w-full bg-slate-100" />
                <div className="h-0.5 w-full bg-slate-100" />
                <div className="h-0.5 w-full bg-slate-100" />
                <div className="h-1 w-10 bg-slate-300 mt-1" />
                <div className="h-0.5 w-full bg-slate-100" />
              </div>
              <div className="col-span-1 flex flex-col gap-1 pl-1">
                <div className="h-1 w-full bg-slate-300" />
                <div className="flex flex-wrap gap-0.5">
                   <div className="w-2 h-1 bg-slate-200 rounded-sm" />
                   <div className="w-3 h-1 bg-slate-200 rounded-sm" />
                   <div className="w-2 h-1 bg-slate-200 rounded-sm" />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`aspect-[3/4] rounded-lg shadow-sm group-hover:shadow-md transition-all overflow-hidden ${active ? 'ring-2 ring-indigo-500 shadow-xl' : ''}`}>
      {renderLayoutPreview()}
    </div>
  );
};

export default LayoutThumbnail;

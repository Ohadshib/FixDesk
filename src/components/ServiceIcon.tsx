import type {ReactNode} from 'react';
const shapes:Record<string,ReactNode>={
desktop:<><rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 21h8M12 17v4M6 11h3l2-3 3 6 2-3h2"/></>,
mail:<><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/><path d="M16 16h2" strokeWidth="2.4"/></>,
network:<><path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0"/><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none"/></>,
cloud:<><path d="M7 18H6a4 4 0 0 1-.7-8A6.5 6.5 0 0 1 18 8.5a4.8 4.8 0 0 1 1 9.5h-2"/><path d="M9 13h6l-2-2m2 6H9l2 2"/></>,
shield:<><path d="M12 3 20 6v6c0 5-5 8-8 10-3-2-8-5-8-10V6z"/><rect x="9" y="10" width="6" height="5" rx="1"/><path d="M10 10V8a2 2 0 0 1 4 0v2"/></>,
tools:<><path d="M4 6h16M4 12h16M4 18h16"/><rect x="7" y="3.5" width="4" height="5" rx="1.5" fill="var(--icon-surface,#16273a)"/><rect x="14" y="9.5" width="4" height="5" rx="1.5" fill="var(--icon-surface,#16273a)"/><rect x="8" y="15.5" width="4" height="5" rx="1.5" fill="var(--icon-surface,#16273a)"/></>,
speed:<><path d="M4 18a9 9 0 1 1 16 0H4zM12 13l4-5M6 12l1 1M12 5v2M18 12l-1 1"/><circle cx="12" cy="13" r="1.5"/></>,
alert:<><path d="M10.3 4.5a2 2 0 0 1 3.4 0l7 12A2 2 0 0 1 19 20H5a2 2 0 0 1-1.7-3.5zM12 9v4"/><circle cx="12" cy="16.5" r=".8" fill="currentColor" stroke="none"/></>,
assist:<><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3"/><path d="M6 12h3l2-4 3 8 2-4h2"/></>,
check:<path d="m5 12 4 4L19 6"/>,
arrow:<path d="M20 12H4m6-6-6 6 6 6"/>,
back:<path d="M4 12h16m-6-6 6 6-6 6"/>,
chat:<><path d="M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3-.5l-5 1 1-4a8 8 0 1 1 15-4.5z"/><path d="M8 10h8M8 14h5"/></>,
review:<><rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 7h6M9 11h6m-6 5 2 2 4-4"/></>,
connect:<><rect x="3" y="4" width="18" height="13" rx="3"/><path d="M8 21h8M12 17v4m-4-10 3 3 5-5"/></>
};
export default function ServiceIcon({name,className=''}:{name:string;className?:string}){return <svg className={'fd-icon '+className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{shapes[name]??shapes.tools}</svg>}

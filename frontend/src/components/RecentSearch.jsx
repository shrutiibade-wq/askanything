import React from "react";

function RecentSearch({ recentHistory, setRecentHistory, setSelectHistory }) {

 
  const clearHistory = () => {

    const userEmail = localStorage.getItem("userEmail");

    if (!userEmail) return;

    localStorage.removeItem(`history_${userEmail}`);

    setRecentHistory([]);
  };

  const clearSelectedHistory = (selectedItem) => {

    const userEmail = localStorage.getItem("userEmail");

    if (!userEmail) return;

    let history =
      JSON.parse(localStorage.getItem(`history_${userEmail}`)) || [];

    history = history.filter(item => item !== selectedItem);

    setRecentHistory(history);

    localStorage.setItem(
      `history_${userEmail}`,
      JSON.stringify(history)
    );
  };

  return (
    <div className='col-span-1 dark:bg-zinc-800 bg-red-100 pt-3'>

      <h1 className='text-xl dark:text-white text-zinc-800 flex justify-center items-center gap-3'>
        <span>Recent Search</span>

        <button onClick={clearHistory} className='cursor-pointer bg-transparent p-1 hover:bg-zinc-700 rounded'><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z"/></svg></button>
      </h1>

      <ul className='text-left overflow-auto mt-2'>
        {
          recentHistory && recentHistory.map((item, index) => (
            <div key={index} className="flex justify-between pr-3 py-1">

              <li
                onClick={() => setSelectHistory(item)}
                className='w-full p-1 pl-5 truncate dark:text-zinc-400 text-zinc-700 cursor-pointer hover:bg-red-200 dark:hover:bg-zinc-700'
              >
                {item}
              </li>

             <button onClick={()=>clearSelectedHistory(item)} className='cursor-pointer bg-transparent p-1 hover:bg-zinc-900 bg-zinc-700 rounded'><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M312-144q-29.7 0-50.85-21.15Q240-186.3 240-216v-480h-48v-72h192v-48h192v48h192v72h-48v479.57Q720-186 698.85-165T648-144H312Zm336-552H312v480h336v-480ZM384-288h72v-336h-72v336Zm120 0h72v-336h-72v336ZM312-696v480-480Z"/></svg></button>

            </div>
          ))
        }
      </ul>

    </div>
  );
}

export default RecentSearch;


function ActionButtons({ onCreate, onRead, onUpdate, onDelete, loading }) {
  return (
    <>
      <button
        onClick={onCreate}
        disabled={loading}
        className="rounded-lg bg-blue-600 p-3 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Create
      </button>

      <button
        onClick={onRead}
        disabled={loading}
        className="rounded-lg bg-slate-700 p-3 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
      >
        Read
      </button>

      <button
        onClick={onUpdate}
        disabled={loading}
        className="rounded-lg bg-amber-500 p-3 text-sm font-medium text-white hover:bg-amber-600 disabled:opacity-50"
      >
        Update
      </button>

      <button
        onClick={onDelete}
        disabled={loading}
        className="rounded-lg bg-red-600 p-3 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
      >
        Delete
      </button>
    </>
  );
}

export default ActionButtons;

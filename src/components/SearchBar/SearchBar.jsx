export default function SearchBar({ onSearch }) {
  const handleChange = (e) => {
    onSearch(e.target.value)
  }

  return (
    <input
      type="text"
      placeholder="Search recipes..."
      onChange={handleChange}
    />
  )
}
function Counter({ count, onIncrement, outIncrement }) {
    return (
        <div>
            <p>Kamu menenkan tombol sebanyak {count} kali</p>
            <button onClick={onIncrement}>Tambah</button>
            <button onClick={outIncrement}>Kurang</button>
        </div>
    )
}

export default Counter;
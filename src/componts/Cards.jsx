function Cards() {
  return (
    <>
      <div className="container mt-5 ">
        <table className="table table-bordered text-center border-3 border-danger border-4 w-xll-100">
          <thead>
            <tr>
              <th>ID</th>
              <th>Item Name</th>
              <th>item price</th>
            </tr>
            <tr>
              <td>0</td>
              <td rowSpan={2} className="text-center ">
                item 0
              </td>
              <td>0</td>
            </tr>
            <tr>
              <td>1</td>
              <td>$1</td>
            </tr>
            <tr>
              <td>2</td>
              <td>item 2</td>
              <td>$2</td>
            </tr>
            <tr>
              <td>3</td>
              <td>item 3</td>
              <td>$3</td>
            </tr>
            <tr>
              <td>4</td>
              <td>item 4</td>
              <td>$4</td>
            </tr>
          </thead>
        </table>
      </div>
    </>
  );
}

export default Cards;

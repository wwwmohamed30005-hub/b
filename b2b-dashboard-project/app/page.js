export default function B2BDashboard() {
  const monthlyData = [
    { month: 'May', revenue: '6,449,000', lid: 27, links: 15 },
    { month: 'April', revenue: '14,265,820', lid: 104, links: 45 },
    { month: 'March', revenue: '10,365,708', lid: 87, links: 39 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-100 to-red-50 flex text-black">
      <div className="w-64 bg-gradient-to-b from-red-700 to-black text-white p-5">
        <div className="bg-white rounded-3xl p-4 mb-8">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/33/Eand_Logo.svg"
            alt="e&"
            className="w-full h-24 object-contain"
          />
        </div>

        <div className="space-y-3">
          {['Overview', 'LOS', 'Solution', 'NTRA', 'Implementation', 'Activation'].map((item) => (
            <div
              key={item}
              className="bg-white/10 hover:bg-red-600 rounded-2xl px-4 py-3"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-8">
        <h1 className="text-6xl font-bold mb-8">
          <span className="text-red-600">B2B</span> Dashboard
        </h1>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <h2 className="text-3xl font-bold mb-6 text-red-600">
            Closed by Month
          </h2>

          <table className="w-full">
            <thead>
              <tr className="bg-red-600 text-white">
                <th className="p-4 text-left">Category</th>
                {monthlyData.map((item) => (
                  <th key={item.month} className="p-4">
                    {item.month}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="p-4 font-semibold">Revenue (EGP)</td>
                {monthlyData.map((item) => (
                  <td key={item.month} className="text-center p-4">
                    {item.revenue}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-semibold">No. of LID</td>
                {monthlyData.map((item) => (
                  <td key={item.month} className="text-center p-4">
                    {item.lid}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-semibold">No. of Links</td>
                {monthlyData.map((item) => (
                  <td key={item.month} className="text-center p-4">
                    {item.links}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
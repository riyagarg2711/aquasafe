type SpecificationItem = {
  header: string[];
  content: string[][];
};

type SpecificationProps = {
  data: SpecificationItem;
};

const Specification = ({ data }: SpecificationProps) => {
  return (
    <table className="min-w-full table-auto border-collapse border-2 border-gray-300">
      <thead>
        <tr>
          {data.header.map((item, index) => (
            <th
              key={index}
              className="border-2 border-gray-300 p-2 text-center font-roboto max-2xl:text-sm font-semibold text-primary uppercase"
            >
              {item}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.content.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((cell, cellIndex) => (
              <td
                key={cellIndex}
                className="border-2 border-gray-300 p-2 text-sm 2xl:text-base"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Specification;

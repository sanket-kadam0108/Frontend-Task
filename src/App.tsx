import GenericTable from './components/GenericTable/GenericTable';
import { TableProvider } from './context/TableProvider';

function App() {
  return (
    <main>
      <TableProvider>
        <GenericTable />
      </TableProvider>
    </main>
  );
}

export default App;

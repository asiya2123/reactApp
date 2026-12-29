import './App.css';
import { Heading1} from './headingComponents/headings';
import { Flowers } from './imageComponents/img';
import SkillTables from './tableComponent/tables';
import {OrderList,UnorderList} from './listComponents/list';
import Button  from './buttonComponents/button';
function App() {
  return (
    <div class='body'>
    <Heading1/>
    <Flowers/>
    <Button/>
    <SkillTables/>
    <UnorderList/>
    </div>
  )
};

export default App;

import {appleImg, searchImg, bagImg} from '../utils/helper'
import {navLists} from '../constants/index'


const Navbar = () => {
  return (
    <header className='w-full py-5 sm:px-10 px-5 flex items-center justify-between'>
        <nav className='flex w-full  screen-max-width'>
            <img src={appleImg} alt="apple" width={14} height={18} />

            <ul className='flex flex-1 text-white justify-center max-sm:hidden'>
                {navLists.map((el, i) =>(
                    <li className='px-5 text-sm cursor-pointer text-gray transition-all hover:text-white' key={i}>
                        {el}
                    </li>
                ))}
            </ul>

            <div className='flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1'>
                <img src={searchImg} alt="searchImage" width={18} height={18} />
                <img src={bagImg} alt="bagImage" width={18} height={18} />
            </div>
        </nav>
    </header>
  )
}

export default Navbar
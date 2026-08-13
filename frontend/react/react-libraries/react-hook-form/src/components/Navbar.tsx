import Link from "next/link";
import React from "react";

const navLinks = [
  {
    lable: "Form",
    tag: "controledform",
  },
  {
    lable: "HookFormFundamentals",
    tag: "hookformfundamentals",
  },
  {
    lable: "HookFormAditiolan",
    tag: "hookformaditional",
  },
  {
    lable: "HookFormAsync",
    tag: "hookformasync",
  },
  {
    lable: "HookFormZod",
    tag: "hookformzod",
  },
];

const Navbar = () => {
  return (
    <div>
      <ul className="flex gap-4 justify-end">
        {navLinks.map((link, i) => {
          return (
            <li>
              <Link className="text-white" href={link.tag}>
                {link.lable}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Navbar;

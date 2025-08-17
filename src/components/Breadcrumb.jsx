import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { GrHomeRounded } from 'react-icons/gr';

const Breadcrumb = () => {
  const { id } = useParams();

  return (
    <div className="bg-[#F2F4F5]">
      <div className="container max-w-5xl mx-auto py-6 text-[#5F6C72] text-sm">
        <nav aria-label="Breadcrumb">
          <ul className="flex items-center space-x-2">
            <li>
              <Link to="/" className="flex items-center hover:text-orange-500">
                <GrHomeRounded className="mr-1" />
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link to="/shop" className="hover:text-orange-500">
                Shop
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link to="/shop" className="hover:text-orange-500">
                Shop Grid
              </Link>
            </li>
            {id && (
              <>
                <li>/</li>
                <li aria-current="page">Product {id}</li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Breadcrumb;

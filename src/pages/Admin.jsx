import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

async function getProducts() {
  const response = await fetch("https://fakestoreapi.com/products");
  return response.json();
}

async function deleteProduct(id) {
  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`,
    {
      method: "DELETE",
    }
  );

  return response.json();
}

function Admin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });
    },
  });

  function logout() {
    localStorage.removeItem("isAdmin");
    navigate("/login");
  }

  if (isLoading) {
    return <h2 className="message">Loading...</h2>;
  }

  return (
    <main className="container">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Manage products</p>
        </div>

        <button onClick={logout}>Logout</button>
      </div>

      <div className="admin-list">
        {products.map((product) => (
          <div className="admin-product" key={product.id}>
            <img src={product.image} alt={product.title} />
            <p>{product.title}</p>
            <p>${product.price}</p>

            <button
              className="delete-button"
              onClick={() =>
                deleteMutation.mutate(product.id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <p className="note">
        Fake Store API does not permanently save delete changes.
      </p>
    </main>
  );
}

export default Admin;

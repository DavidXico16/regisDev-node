
const regisDev = (req, res) => {
  const { data } = req.body;
  
  return res.status(200).json({
    data,
    tipo: "node_nombre" 
  });
};

module.exports = { regisDev };

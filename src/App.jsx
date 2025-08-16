import { useState } from "react";
import {
  useGetTodosQuery,
  useAddTodoMutation,
  useEditTodoMutation,
  useDeleteTodoMutation,
  useIsCompletedUserMutation,
  useAddImageMutation,
  useDeleteImageMutation, // Добавляем мутации
} from "./reducers/todoSlice";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";

import {
  Drawer,
  IconButton,
  CircularProgress,
  Button,
  TextField,
} from "@mui/material";
import { Delete, Edit, Add, Close, Photo, Upload, Delete as DeleteIcon } from "@mui/icons-material";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const App = () => {
  const { data, isLoading, refetch } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [editTodo] = useEditTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const [isCompletedUser] = useIsCompletedUserMutation();
  const [addImage] = useAddImageMutation();
  const [deleteImage] = useDeleteImageMutation();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerImages, setDrawerImages] = useState([]);
  const [drawerTodoId, setDrawerTodoId] = useState(null); // Сохраняем ID todo для мутаций
  const [fileInput, setFileInput] = useState(null); // Для нового изображения

  const handleAddSave = async (formData) => {
    await addTodo(formData);
    setIsAddOpen(false);
    refetch(); // Обновить список
  };

  const handleEditSave = async (formData) => {
    await editTodo(formData);
    setIsEditOpen(false);
    refetch();
  };

  const openDrawer = (images, todoId) => {
    setDrawerImages(images);
    setDrawerTodoId(todoId);
    setDrawerOpen(true);
    setFileInput(null);
  };

  const handleAddImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !drawerTodoId) return;

    const formData = new FormData();
    formData.append("image", file);
    formData.append("todoId", drawerTodoId);

    try {
      await addImage(formData).unwrap();
      refetch(); // Перезагружаем данные, чтобы обновить изображения
      // Опционально: можно обновить только drawerImages без полного refetch
    } catch (error) {
      console.error("Failed to add image:", error);
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!drawerTodoId) return;

    try {
      await deleteImage({ todoId: drawerTodoId, imageId }).unwrap();
      setDrawerImages((prev) => prev.filter((img) => img.id !== imageId));
      // Также можно вызвать refetch() для полного обновления
      refetch();
    } catch (error) {
      console.error("Failed to delete image:", error);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">
      <h1 className="text-[50px] font-extrabold mb-6 text-center text-gray-800 drop-shadow">
        ✅ Todo List
      </h1>

      <div className="w-full flex justify-center mb-6 space-x-3">
        <Button
          variant="contained"
          color="primary"
          startIcon={<Add />}
          onClick={() => setIsAddOpen(true)}
        >
          Add Todo
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center mt-10">
          <CircularProgress />
        </div>
      ) : (
        <div className="space-y-4 max-w-3xl mx-auto">
          {data?.data?.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center justify-between p-4 rounded-2xl shadow-md transition hover:shadow-lg ${
                todo.completed ? "bg-green-100" : "bg-white"
              }`}
            >
              <div className="flex items-center space-x-3">
                <img
                  className="w-14 h-14 rounded-xl object-cover border"
                  src={`http://37.27.29.18:8001/images/${todo.images[0]?.imageName}`}
                  alt={todo.name}
                />
                <span
                  className={`text-lg font-medium ${
                    todo.completed ? "line-through text-gray-500" : "text-gray-800"
                  }`}
                >
                  {todo.name}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="outlined"
                  color={todo.isCompleted ? "success" : "error"}
                  onClick={() => isCompletedUser(todo.id)}
                >
                  {todo.isCompleted ? "Active" : "Inactive"}
                </Button>

                <IconButton
                  color="info"
                  onClick={() => openDrawer(todo.images, todo.id)}
                >
                  <Photo />
                </IconButton>

                <IconButton
                  color="warning"
                  onClick={() => {
                    setSelectedTodo(todo);
                    setIsEditOpen(true);
                  }}
                >
                  <Edit />
                </IconButton>

                <IconButton
                  color="error"
                  onClick={() => deleteTodo(todo.id)}
                >
                  <Delete />
                </IconButton>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drawer with Swiper and Image Management */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <div className="w-[400px] h-full flex flex-col bg-white">
          <div className="flex justify-between items-center p-3 border-b">
            <h2 className="text-lg font-semibold">Photos</h2>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <Close />
            </IconButton>
          </div>

          <div className="p-3 border-b">
            {/* Add Image Button */}
            <label htmlFor="upload-image">
              <input
                id="upload-image"
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleAddImage}
              />
              <Button
                variant="contained"
                component="span"
                startIcon={<Upload />}
                size="small"
                fullWidth
              >
                Add Image
              </Button>
            </label>
          </div>

          <div className="flex-1 overflow-hidden">
            {drawerImages.length > 0 ? (
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                className="h-full"
              >
                {drawerImages.map((img) => (
                  <SwiperSlide key={img.id}>
                    <div className="relative h-full">
                      <img
                        src={`http://37.27.29.18:8001/images/${img.imageName}`}
                        alt="todo"
                        className="w-full h-full object-contain"
                      />
                      {/* Delete Button */}
                      <IconButton
                        className="absolute top-2 right-2 bg-red-600 text-white hover:bg-red-700"
                        size="small"
                        onClick={() => handleDeleteImage(img.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <p className="text-center text-gray-500 mt-10">
                No images available
              </p>
            )}
          </div>
        </div>
      </Drawer>

      {isAddOpen && (
        <AddModal onClose={() => setIsAddOpen(false)} onSave={handleAddSave} />
      )}
      {isEditOpen && selectedTodo && (
        <EditModal
          onClose={() => setIsEditOpen(false)}
          onSave={handleEditSave}
          todo={selectedTodo}
        />
      )}
    </div>
  );
};

export default App;
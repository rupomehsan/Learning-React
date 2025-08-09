import React, { useReducer, useEffect } from "react";
import { commonStyles } from "../../styles/commonStyles";



interface PostState {
  loading: boolean;
  error: string | null;
  post: any | null;
}

// Define action types
type PostAction = 
  | { type: "FETCH_POST_REQUEST" } 
  | { type: "FETCH_POST_SUCCESS"; payload: any } 
  | { type: "FETCH_POST_FAILURE"; payload: string };

// Reducer function
const postReducer = (state: PostState, action: PostAction): PostState => {
  switch (action.type) {
    case "FETCH_POST_REQUEST":
      return { ...state, loading: true, error: null };
    case "FETCH_POST_SUCCESS":
      return { ...state, loading: false, post: action.payload };
    case "FETCH_POST_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

// Custom hook for fetching post data
const usePost = (postId: number = 1) => {
  const initialState: PostState = {
    loading: false,
    error: null,
    post: null,
  };

  const [state, dispatch] = useReducer(postReducer, initialState);

  useEffect(() => {
    const fetchPost = async () => {
      dispatch({ type: "FETCH_POST_REQUEST" });
      
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        dispatch({ type: "FETCH_POST_SUCCESS", payload: data });
      } catch (error) {
        dispatch({ 
          type: "FETCH_POST_FAILURE", 
          payload: error instanceof Error ? error.message : "An error occurred" 
        });
      }
    };

    fetchPost();
  }, [postId]);

  return state;
};

// Main component
const GetPost: React.FC = () => {
  const { loading, error, post } = usePost(1);
  const [selectedPostId, setSelectedPostId] = React.useState(1);
  const selectedPost = usePost(selectedPostId);

  const handlePostChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPostId(Number(event.target.value));
  };

  return (
    <div style={{ 
      padding: "20px", 
      border: "1px solid #ddd", 
      borderRadius: "8px",
      margin: "20px 0"
    }}>
      <h2 style={{ color: "#007bff", marginBottom: "20px" }}>
        📄 Fetch Data with useReducer & useEffect
      </h2>

      {/* Post Selector */}
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="postSelect" style={{ marginRight: "10px", fontWeight: "bold" }}>
          Select Post ID:
        </label>
        <select 
          id="postSelect"
          value={selectedPostId} 
          onChange={handlePostChange}
          style={{
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            fontSize: "14px"
          }}
        >
          {[...Array(10)].map((_, i) => (
            <option key={i + 1} value={i + 1}>
              Post {i + 1}
            </option>
          ))}
        </select>
      </div>

      {/* Default Post (ID: 1) */}
      <div style={commonStyles.section}>
        <h3 style={{ color: "#2c3e50" }}>Default Post (ID: 1)</h3>
        {loading && (
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            color: "#007bff" 
          }}>
            <span>🔄 Loading...</span>
          </div>
        )}
        
        {error && (
          <div style={{ 
            color: "#dc3545", 
            padding: "10px", 
            backgroundColor: "#f8d7da", 
            border: "1px solid #f5c6cb", 
            borderRadius: "4px",
            marginBottom: "15px"
          }}>
            ❌ Error: {error}
          </div>
        )}
        
        {post && (
          <div style={{
            backgroundColor: "#f8f9fa",
            padding: "15px",
            borderRadius: "8px",
            border: "1px solid #e9ecef"
          }}>
            <div style={{ marginBottom: "10px" }}>
              <strong>📌 ID:</strong> {(post as any).id}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>👤 User ID:</strong> {(post as any).userId}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>📝 Title:</strong> 
              <div style={{ 
                marginTop: "5px", 
                fontStyle: "italic",
                color: "#495057"
              }}>
                "{(post as any).title}"
              </div>
            </div>
            <div>
              <strong>📄 Body:</strong>
              <div style={{ 
                marginTop: "5px", 
                lineHeight: "1.5",
                color: "#6c757d"
              }}>
                {(post as any).body}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selected Post */}
      <div style={commonStyles.section}>
        <h3 style={{ color: "#2c3e50" }}>Selected Post (ID: {selectedPostId})</h3>
        {selectedPost.loading && (
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            color: "#007bff" 
          }}>
            <span>🔄 Loading...</span>
          </div>
        )}
        
        {selectedPost.error && (
          <div style={{ 
            color: "#dc3545", 
            padding: "10px", 
            backgroundColor: "#f8d7da", 
            border: "1px solid #f5c6cb", 
            borderRadius: "4px",
            marginBottom: "15px"
          }}>
            ❌ Error: {selectedPost.error}
          </div>
        )}
        
        {selectedPost.post && (
          <div style={{
            backgroundColor: "#e8f5e8",
            padding: "15px",
            borderRadius: "8px",
            border: "1px solid #4caf50"
          }}>
            <div style={{ marginBottom: "10px" }}>
              <strong>📌 ID:</strong> {(selectedPost.post as any).id}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>👤 User ID:</strong> {(selectedPost.post as any).userId}
            </div>
            <div style={{ marginBottom: "10px" }}>
              <strong>📝 Title:</strong> 
              <div style={{ 
                marginTop: "5px", 
                fontStyle: "italic",
                color: "#495057"
              }}>
                "{(selectedPost.post as any).title}"
              </div>
            </div>
            <div>
              <strong>📄 Body:</strong>
              <div style={{ 
                marginTop: "5px", 
                lineHeight: "1.5",
                color: "#6c757d"
              }}>
                {(selectedPost.post as any).body}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* API Information */}
      <div style={{
        backgroundColor: "#fff3cd",
        padding: "15px",
        borderRadius: "8px",
        border: "1px solid #ffeaa7",
        marginTop: "20px"
      }}>
        <h4 style={{ color: "#856404", marginBottom: "10px" }}>
          📡 API Information
        </h4>
        <p style={{ color: "#856404", margin: 0 }}>
          <strong>Endpoint:</strong> https://jsonplaceholder.typicode.com/posts/[id]
        </p>
        <p style={{ color: "#856404", margin: "5px 0 0 0" }}>
          This component demonstrates data fetching using useReducer for state management and useEffect for side effects.
        </p>
      </div>
    </div>
  );
};

export default GetPost;

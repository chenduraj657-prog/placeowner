import Post from './Post';
import { withNavigation } from '../../Common/withNavigation';
import { connect } from 'react-redux';
import { PostRequest } from './Post-slice';

const mapStateToProps = (state) => {
  // console.log('login---->', state.Login);
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {
    // Loginrequest: (data) => dispatch(LoginRequest(data)),
    PostRequest: (data) => dispatch(PostRequest(data)),
  };  
};

export default withNavigation(
  connect(mapStateToProps, mapDispatchToProps)(Post),
);
